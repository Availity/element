import{j as o}from"./iframe-DIuMWNsk.js";import{C as p}from"./RadioGroup-CBARtusN.js";import{B as m}from"./index-NCGrCUlk.js";import{P as l}from"./index-hG7uxqCB.js";import{T as n}from"./index-DKjuxSaC.js";import{c as e,d as i}from"./index-B-DbRqTa.js";import{G as d}from"./index-CQEdZrII.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-C3mcOpNw.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-Gvn_uARp.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-pC6FUnVu.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-D9PmcuQn.js";import"./styled-Cl5tDPc_.js";import"./IconButton-BF8RiAiP.js";import"./memoTheme-BQyud-Lb.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-C2Z2UXF_.js";import"./useTimeout-DeEsdBaK.js";import"./TransitionGroupContext-C_y3Si3m.js";import"./useForkRef-VbJRJuDm.js";import"./useEventCallback-C_YGY0Ny.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-DUUXCTwb.js";import"./Tooltip-Dega6Rjl.js";import"./useTheme-C8HpTMJA.js";import"./useSlot-CK7B-QrU.js";import"./mergeSlotProps-CO4LClqx.js";import"./useControlled-xfmJL83u.js";import"./getReactElementRef-BAanBZOj.js";import"./Portal-DSmt0nxq.js";import"./utils-CC9yEPcX.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-ECY4T5nA.js";import"./Button-BNSiTbqS.js";import"./Paper-BALVjJTi.js";import"./Typography-Dh8bQSUH.js";import"./index-MVgG_W0q.js";import"./index-BqcHTYyq.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-DxD84p0n.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-D39We4vg.js";import"./formControlState-Dq1zat_P.js";import"./Select-B-BCcp5Q.js";import"./SelectFocusSourceContext-BJE2eBPW.js";import"./Popover-Cw7B2lSe.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-QHux2rq9.js";import"./debounce-Be36O1Ab.js";import"./Modal-CJakuted.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-DTXt6NWO.js";import"./Fade-DQuG7bi3.js";import"./List-CKr2SV6G.js";import"./createSvgIcon-BESXs-lC.js";import"./OutlinedInput-Ct3s-yyh.js";import"./FormHelperText-D7JayVf4.js";import"./FormControlLabel-pSZ4dRku.js";import"./Switch-D_0Pby0B.js";import"./SwitchBase-BOqKdfZa.js";import"./Radio-DzB9EhDg.js";import"./RadioGroup-zwZMIC-3.js";import"./FormGroup-DDMDWw_O.js";import"./Stack-CW04SMyr.js";import"./styled-CuEXrvZp.js";import"./Box-CwqCrppQ.js";import"./Divider-DFMN3o3C.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-Cfcl0n7K.js";import"./Container-C-ShaENB.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
