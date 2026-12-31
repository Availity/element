import{j as o}from"./iframe-DyHeT_5q.js";import{C as p}from"./RadioGroup-C8mngHAX.js";import{B as m}from"./index-Dt-aR_ii.js";import{P as l}from"./index-DhrVei1g.js";import{T as n}from"./index-CevLvXbS.js";import{c as e,d as i}from"./index-i1A7idDC.js";import{G as d}from"./index-qewlvbN7.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-Csht02-h.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-Cm_vHcsi.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-CIDeM0OO.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-D982bV0K.js";import"./styled-Cet-vI6o.js";import"./IconButton-CMXTykzE.js";import"./memoTheme-Dnt2HRvC.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-bTp5jAxp.js";import"./useTimeout-IiCYoRGw.js";import"./TransitionGroupContext-CHrxNh6U.js";import"./useForkRef-BMjc2BkJ.js";import"./useEventCallback-BjsNc7TO.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Do18LOcg.js";import"./Tooltip-Dc26Ns7d.js";import"./useTheme-D1vd7knm.js";import"./useSlot-B6gUFe8V.js";import"./mergeSlotProps-C-PbtIAS.js";import"./useControlled-C4mubeow.js";import"./getReactElementRef-Ccp5kOJx.js";import"./Portal-CdmX6u-j.js";import"./utils-DwlMNNjj.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-CII2xttG.js";import"./Button-dzKcbPLY.js";import"./Paper-B-fczD7D.js";import"./Typography-oKlEE0mt.js";import"./index-MVgG_W0q.js";import"./index-BWblzynr.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-DTdM0dj6.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-B_RC2Gt8.js";import"./formControlState-Dq1zat_P.js";import"./Select-IfXORtmh.js";import"./SelectFocusSourceContext-BCIq02yE.js";import"./Popover-CERp8-iM.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-CMKSVCFD.js";import"./debounce-Be36O1Ab.js";import"./Modal-D4uXPdH7.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CcTKlqVD.js";import"./Fade-D0cDXVDS.js";import"./List-Qte_xbU5.js";import"./createSvgIcon-C12TXkzE.js";import"./OutlinedInput-DodLaQ8M.js";import"./FormHelperText-CKWJ9eqL.js";import"./FormControlLabel-C9kxjcYu.js";import"./Switch-CfJM33eX.js";import"./SwitchBase-aRufeXd9.js";import"./Radio-BnB-UaTZ.js";import"./RadioGroup-hHocvOI4.js";import"./FormGroup-DdjuaLRJ.js";import"./Stack-Dc_V6M9Q.js";import"./styled-BJ75IswZ.js";import"./Box-CnuGyfXC.js";import"./Divider-DsHb_Z5k.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-DbuDv3C7.js";import"./Container-xwG6gPBp.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
